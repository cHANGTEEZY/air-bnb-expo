import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { type TextInputInstance, View } from "react-native";

import { authClient, useSession } from "@/lib/auth-client";
import { haptics } from "@/lib/haptics";
import { logger } from "@/utils/logger";
import { getFieldError } from "@/utils/errors";

import { Alert } from "heroui-native/alert";
import { Button } from "heroui-native/button";
import { Spinner } from "heroui-native/spinner";

import { MIN_PASSWORD, signUpSchema } from "../schemas";
import { AuthField, AuthPasswordField } from "./auth-field";
import { AuthFooter } from "./auth-footer";

export function SignUpForm() {
  const [error, setError] = useState<string | null>(null);
  const lastNameRef = useRef<TextInputInstance>(null);
  const usernameRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmPasswordRef = useRef<TextInputInstance>(null);
  const { refetch } = useSession();

  const form = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: signUpSchema,
    },
    onSubmitInvalid: () =>
      haptics.error().showToast({ title: "Check the highlighted fields" }),
    onSubmit: async ({ value }) => {
      setError(null);
      try {
        const firstName = value.firstName.trim();
        const lastName = value.lastName.trim();
        const { error: signUpError } = await authClient.signUp.email({
          name: [firstName, lastName].filter(Boolean).join(" "),
          firstName,
          lastName: lastName || undefined,
          username: value.username.trim() || undefined,
          email: value.email.trim(),
          password: value.password,
        });

        if (signUpError) {
          haptics.error().showToast({ title: "Couldn’t create account" });
          setError(
            signUpError.message ??
              "We couldn't create your account. That email may already be in use.",
          );
          return;
        }

        await refetch();
        haptics.success().showToast({ title: "Account created" });
      } catch (err) {
        logger.error("sign-up failed", err);
        haptics.error().showToast({ title: "Couldn’t create account" });
        setError(
          err instanceof Error
            ? "We couldn't create your account. That email may already be in use."
            : "Sign up failed. Please try again.",
        );
      }
    },
  });

  return (
    <>
      <View className="gap-5">
        {error ? (
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Couldn&apos;t create account</Alert.Title>
              <Alert.Description>{error}</Alert.Description>
            </Alert.Content>
          </Alert>
        ) : null}

        <form.Field name="firstName">
          {(field) => (
            <AuthField
              label="First name"
              placeholder="Your first name"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta.errors)}
              autoCapitalize="words"
              autoComplete="given-name"
              textContentType="givenName"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => lastNameRef.current?.focus()}
            />
          )}
        </form.Field>

        <form.Field name="lastName">
          {(field) => (
            <AuthField
              ref={lastNameRef}
              label="Last name (optional)"
              placeholder="Your last name"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta.errors)}
              autoCapitalize="words"
              autoComplete="family-name"
              textContentType="familyName"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => usernameRef.current?.focus()}
            />
          )}
        </form.Field>

        <form.Field name="username">
          {(field) => (
            <AuthField
              ref={usernameRef}
              label="Username (optional)"
              placeholder="Choose a username"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta.errors)}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username-new"
              textContentType="username"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => emailRef.current?.focus()}
            />
          )}
        </form.Field>

        <form.Field name="email">
          {(field) => (
            <AuthField
              ref={emailRef}
              label="Email"
              placeholder="you@example.com"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta.errors)}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              keyboardType="email-address"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
          )}
        </form.Field>

        <form.Field name="password">
          {(field) => (
            <AuthPasswordField
              ref={passwordRef}
              label="Password"
              placeholder="Create a password"
              description={`At least ${MIN_PASSWORD} characters.`}
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta.errors)}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => confirmPasswordRef.current?.focus()}
            />
          )}
        </form.Field>

        <form.Field name="confirmPassword">
          {(field) => (
            <AuthPasswordField
              ref={confirmPasswordRef}
              label="Confirm password"
              placeholder="Confirm your password"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta.errors)}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="go"
              onSubmitEditing={() => form.handleSubmit()}
            />
          )}
        </form.Field>

        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button
              variant="primary"
              size="md"
              className="mt-1"
              isDisabled={isSubmitting}
              onPress={() => form.handleSubmit()}
            >
              {isSubmitting ? (
                <Spinner size="sm" color="white" />
              ) : (
                <Button.Label>Create account</Button.Label>
              )}
            </Button>
          )}
        </form.Subscribe>
      </View>

      <AuthFooter
        prompt="Already have an account?"
        actionLabel="Sign in"
        href="/sign-in"
      />
    </>
  );
}
