import { hashPassword, comparePassword } from '../utils/bcrypt.js';
import { generateToken } from '../utils/jwt.js';

export const register = async (req, res) => {
  try {
    const { email, name, password, role = 'User' } = req.body;

    if (!email || !name || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await hashPassword(password);

    const { data, error } = await supabase
      .from('users')
      .insert([{ email, name, password: hashedPassword, role }])
      .select('id, email, name, role, created_at')
      .single();

    if (error) throw error;

    const token = generateToken({ id: data.id, email: data.email, role: data.role });

    res.status(201).json({
      message: 'User registered successfully',
      user: data,
      token
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role });

    const { password: _, ...userWithoutPassword } = user;

    res.json({
      message: 'Login successful',
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, name, role, created_at, updated_at')
      .eq('id', req.user.id)
      .maybeSingle();

    if (error || !user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
};

export const handleLogout = async (req, res) => {
    try {
        // 1. Cek apakah ada cookie token
        // Jika Anda menggunakan middleware untuk mengautentikasi, 
        // Anda mungkin tidak memerlukan langkah ini, tapi ini baik untuk defensive coding.
        const token = req.cookies.jwt;
        if (!token) {
            // Meskipun tidak ada token, kita tetap kirim response sukses
            // untuk memastikan klien log out, tapi berikan status 200/204
            return res.status(200).json({ success: true, message: 'Logout berhasil.' });
        }

        // 2. Hapus Cookie JWT (Logout di sisi Server/Cookie)
        // Kita timpa (overwrite) cookie 'jwt' dengan nilai kosong dan set 
        // tanggal kedaluwarsa ke masa lalu (misalnya 0) agar browser menghapusnya segera.
        res.cookie('jwt', 'loggedOut', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // Hanya https di produksi
            expires: new Date(Date.now() + 10 * 1000),     // Set kedaluwarsa sangat cepat (10 detik)
            maxAge: 0, // 🚩 Set maxAge ke 0 untuk menghapus cookie segera
            sameSite: 'strict',
        });

        // 3. Kirim Response Sukses
        return res.status(200).json({
            success: true,
            message: 'Logout berhasil. Token telah dihapus.',
        });

    } catch (error) {
        console.error(`[AuthController] Error logout:`, error);
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat proses logout.',
        });
    }
}
