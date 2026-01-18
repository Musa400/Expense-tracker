import { model, Schema } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new Schema({
    fullname: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    mobile: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        required: true,
        enum: ['user']
    }
}, { timestamps: true });

userSchema.pre('save', async function() {
    // Only hash if password is modified or new
    if (!this.isModified('password')) return;
    
    this.password = await bcrypt.hash(this.password.toString(), 12);
});

const userModal = model("User", userSchema);
export default userModal