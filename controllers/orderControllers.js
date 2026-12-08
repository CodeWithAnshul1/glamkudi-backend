// import Orders from "../../frontend/src/pages/profile/Orders.jsx";
import Order from "../models/Order.js";
import Product from "../models/product.js"

const placeorder =async(req ,res)=>{
  try { const {productId , selectadd ,paymentmethod,selectsize ,quantity} = req.body;
    // console.log(productId,selectadd,paymentmethod);
    const orderItems =[];
    const product = await Product.findById(productId);
    if(!product) return res.status(404).json({message:"product not found"});

    const subtotal = product.price *quantity;
    const discount =0;
    const deleverycharge = product.price >=500 ? 0 :50 ;
    const grandTotal = (subtotal+deleverycharge)-discount;

    orderItems.push({
      product:productId,
      name:product.title,
      image:product.image,
      price:product.price,
      quantity:quantity,
      size:selectsize,
});
  // console.log(orderItems)
  const order = await Order.create({
    user:req.user.id,
    items:orderItems,

    shippingAddress:{
      name:selectadd.fullName,
      phone:selectadd.phone,
      address:selectadd.address
    },
    subtotal:subtotal,
    discount:discount,
    deleverycharge:deleverycharge,
    grandTotal:grandTotal,
    paymentMethod:paymentmethod,
    paymentStatus:paymentmethod=== "COD" ? "Pending": "paid",
    orderStatus : "Placed",
 });

 console.log(order._id);
   return res.status(201).json({message : "order placed successfully",orderId :order._id});

    }catch(err){
        console.log(err);
        return res.status(500).json({message:"order failed"});
    }

};

 const fetchorder = async(req,res) =>{
  try{
    const order =  await Order.find({user:req.user.id}).sort({createdAt :-1});
    console.log("order check");
    console.log(order);
    return res.status(200).json({orders:order})
    
  }catch(err){
    return res.status(500).json({message:"internal server error"});
  }
 };

 const successorder = async(req , res) => {
  try{
    const {id} = req.params;
    const order = await Order.findById(id);

    console.log(order);
    if(!order) return res.json({message: "order not found "});

    return res.json({message : "success",
      order : order
    });

  }
  catch(err){
    console.log(err);
    return res.status(500).json({message :"internal server error"}) ;
  }
 }

export  {placeorder,fetchorder,successorder};