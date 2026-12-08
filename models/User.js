import mongoose  from "mongoose";
import AddressSchema from "./Address.js";

const UserSchema = new mongoose.Schema({
    name:{
        type :String,
        required:true,
    },
    email:{
        type:String,
        required :true,
        unique :true,
    },
    password :{
        type :String,
        required :true,
    },
    role:{
        type:String,
        default:"user",
    },
    otp:{
        type:String,
    },
    otpexpire:{
        type : Date,
    },
    verified:{
        type:Boolean,
        default:false,

    },

    addresses:{
        type:[AddressSchema],
        default:[]

    }

});
const User =mongoose.model("Users",UserSchema);
export default  User;
