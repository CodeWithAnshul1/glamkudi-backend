import mongoose from "mongoose"

const AddressSchema = new mongoose.Schema({

    fullName:{
        type :String,
        require:true
    },

    phone:{
        type:Number,
        require:true
    },
    address:{
        type:String,
        require:true
    }
},{ timeStamps : true});

// const address = mongoose.model("address",AddressSchema);
export default AddressSchema;