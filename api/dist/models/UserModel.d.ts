import mongoose, { Document } from 'mongoose';
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'farmer' | 'consumer' | 'admin';
    phone?: string;
    address?: string;
    avatar?: string;
    isVerified: boolean;
    verificationToken?: string;
    resetPasswordToken?: string;
    resetPasswordExpires?: Date;
    createdAt: Date;
    updatedAt: Date;
    farmName?: string;
    farmLocation?: string;
    farmSize?: string;
    farmingType?: string;
    certifications?: string[];
    bio?: string;
    comparePassword(candidatePassword: string): Promise<boolean>;
    getProfile(): any;
}
declare const _default: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=UserModel.d.ts.map