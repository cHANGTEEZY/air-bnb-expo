export const ENDPOINTS = {
  users: {
    travellingAccount: "/api/v1/users/me/travelling-account",
    list: "/users",
    detail: (id: string) => `/users/${id}`,
    create: "/users",
    update: (id: string) => `/users/${id}`,
    delete: (id: string) => `/users/${id}`,
  },
} as const;
