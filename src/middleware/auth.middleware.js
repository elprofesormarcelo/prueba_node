// middleware/auth.middleware.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();
const SECRET = process.env.SECRET_KEY || 'secret';

export const verifyToken = (req, res, next) => {
  const tokenHeader = req.headers['authorization'];

  // 1. Verificar si existe la cabecera
  if (!tokenHeader) {
    return res.status(403).json({ success: false, message: 'No se proporcionó token (403)' });
  }

  // 2. Extraer el token del formato "Bearer <token>"
  const token = tokenHeader.split(' ')[1];

  if (!token) {
    return res.status(403).json({ success: false, message: 'Formato de token inválido' });
  }

  // 3. Verificar validez y firma del token
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ success: false, message: 'No autorizado / Token inválido (401)' });
    }
    
    // 4. Token válido: Adjuntar datos del usuario y continuar
    req.userId = decoded.id;
    next();
  });
};