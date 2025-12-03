const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async(req, res) =>{
    let listing= await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;

    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash("success", "New Review Created");
    res.redirect(`/listings/${listing._id}`)
    

}

module.exports.deleteReview = async(req,res)=>{
   let {id, reviewId } = req.params;
   await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}})   // pull oprator -- ye id ke through listing me jayega phir listing ke ander review me saerch krega reviewId ke help se jha milega use del kr dega
   await Review.findByIdAndDelete(reviewId)
   req.flash("success", "Review Deleted");
   res.redirect(`/listings/${id}`);


}