const Joi = require('joi');  // it could happen that one person send listing through url aur us url me kuch schema ke part n ho // jaise title,description,price,country// to us time mere listing me ek aise listing save ho jayegi jisme kuch missing hoga to usse bchne ke liye "Joi" ka use ho rha hai 

module.exports.listingSchema = Joi.object({
      listing:  Joi.object({  // listing object hona chahiye aur required bhi hona chahiye
        title: Joi.string().required(),  // title ka hona jaruri hai aur vo string hona chahiye
        description: Joi.string().required(),  // description string me hona chahiye aur required hai
        location: Joi.string().required(),  // location bhi string mehona chahiye aur required hai
        price: Joi.number().required().min(0), //  price number me hona chahiye aur min value of price is =0
        image: Joi.string().allow("", null), //image string me ho // image na ho tb bhi chl jayega
        country: Joi.string().required(),

    }).required(),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating:Joi.number().required().min(1).max(5),
    comment: Joi.string().required(),
  }).required()
})