import { Request, Response, NextFunction } from 'express';
import { IUser } from '../models/UserModel.js';
export interface AuthRequest extends Request {
    user?: IUser;
}
export declare const verifyToken: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const authorizeRoles: (...roles: string[]) => (req: AuthRequest, res: Response, next: NextFunction) => void;
//# sourceMappingURL=authMiddleware.d.ts.map