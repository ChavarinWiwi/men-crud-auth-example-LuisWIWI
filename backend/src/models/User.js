import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {nameu: {
        type:String,
        required: true,
        trim: true,
        minlength:3,
        manlength: 50,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password:{
        type: String,
        required:true,
        minlength:8,
    }
    },
    { timestamps: true }
);

userSchema.pre('save',async function preSave() {
    if (!this.isModifed('password')) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 10);
    return;
    
})

userSchema.methods.comparePassword = function comparePassword
(rawPassword) {
    return bcrypt.compare(rawPassword, this.password);

};

userSchema.methods.toJSON = function toJSON() {
    const userObject = this.toObject();
    delete userObject.password;
    return userObject;
}

const User = mongoose.model('User', userSchema);

export default User;