import mongoose from 'mongoose';
import 'dotenv/config';
 

const ATLAS_URI = process.env.ATLAS_URI;

try {
  await mongoose.connect(ATLAS_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: "sample_training",
  });
  console.log("Connected to mongoose.")
} catch (e) {
  console.error(e);
}

export default mongoose;
