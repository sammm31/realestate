const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type:String,
            required:true,
            minlength:[3,"minimum charcters should be 3"]
    },
    email: {type : String,
            required :true,
            unique :true
    },
    password: {type :String,
               required :true,
               minlength :8
        },
    age: {type :Number,
          required :true,
          min:18
    },
     role: {
        type: String,
        enum: ["manager", "user", "agent"],
        default: "user"
    },
    profilePhotoKey: {
    type: String,
    default: null
}
})

module.exports = mongoose.model("User", userSchema);