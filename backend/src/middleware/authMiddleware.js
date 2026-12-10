import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
    try {
        let token;

        if (req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer ')
        ) {
            token = req.headers.authorization.split(' ')?.[1];
        }

        if (!token) {
            return res.status(401).json({
                message: 'Authentication is required to access this resource.'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: 'User no longer exists',
            });
        }

        req.user = {
            id: user._id,
            name: user.name,
            email: user.email
        }

        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Not authorized. Invalid or expired token.',
        })
    }
}