// controllers/auth.controller.js
import * as authService from '../services/auth.service.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email y password requeridos' });
    }

    const result = await authService.loginUser(email, password);

    if (result) {
      // Devuelve Bearer Token
      res.status(200).json({ success: true, token: result.token });
    } else {
      // Código 401: No autorizado
      res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error en autenticación' });
  }
};