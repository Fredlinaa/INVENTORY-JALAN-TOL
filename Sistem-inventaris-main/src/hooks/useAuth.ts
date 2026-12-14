// src/hooks/useAuth.ts

// Kita impor useAuth dari file AuthContext.tsx, atau Anda bisa memisahkannya.
// Karena kita sudah mengekspornya di AuthContext.tsx, kita hanya perlu re-export atau mengimpornya.

// Anggap kita mengimpor useAuth dari file context yang sudah kita buat sebelumnya
import { useAuth as useAuthHook } from '@/contexts/AuthContext'; // Ganti path sesuai struktur Anda

// Re-export hook agar lebih bersih
export const useAuth = useAuthHook;

// Catatan: Jika Anda tidak ingin mengekspor useAuth dari AuthContext.tsx,
// Anda bisa menyalin kode useAuth dari AuthContext.tsx ke file ini dan
// pastikan Anda mengimpor AuthContext dengan benar.