const Joi = require('joi');
const listingSchema=Joi.object({
    listing=Joi.object().required()
})

// i dont know why is this validation req although i have added required true in hte model 
// so i am skipping this for mow