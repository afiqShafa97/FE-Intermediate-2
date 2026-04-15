import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      register: ({ username, password, confirmPassword }) => {
        if (!username || !password || !confirmPassword) {
          return { success: false, message: 'Semua kolom harus diisi.' };
        }

        if (password !== confirmPassword) {
          return { success: false, message: 'Konfirmasi kata sandi tidak cocok.' };
        }

        if (!passwordRegex.test(password)) {
          return {
            success: false,
            message: 'Kata sandi harus minimal 8 karakter, mengandung huruf besar, angka, dan simbol.',
          };
        }

        set({
          user: { username, password },
          isAuthenticated: false,
        });

        return { success: true };
      },

      login: ({ username, password }) => {
        const { user } = get();

        if (user && user.username === username && user.password === password) {
          set({ isAuthenticated: true });
          return { success: true };
        }

        return { success: false, message: 'Username atau kata sandi salah.' };
      },

      logout: () => {
        set({ isAuthenticated: false });
      },

      changePassword: ({ newPassword, confirmPassword }) => {
        const { user } = get();

        if (!user) {
          return { success: false, message: 'User tidak ditemukan.' };
        }

        if (!newPassword || !confirmPassword) {
          return { success: false, message: 'Kata sandi baru harus diisi.' };
        }

        if (newPassword !== confirmPassword) {
          return { success: false, message: 'Konfirmasi kata sandi tidak cocok.' };
        }

        if (!passwordRegex.test(newPassword)) {
          return {
            success: false,
            message: 'Kata sandi harus minimal 8 karakter, mengandung huruf besar, angka, dan simbol.',
          };
        }

        set({
          user: { ...user, password: newPassword },
        });

        return { success: true };
      },
    }),
    {
      name: 'chill-auth',
    },
  ),
);
