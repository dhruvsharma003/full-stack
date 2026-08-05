import {Document, ObjectId} from 'mongoose';
export default interface IProduct extends Document {
    id: ObjectId;
    name: string;
    description: string;
    price: number;
    productCode: string;
    Rating: number;
    imageurl: string;
    productAvailabe?: string;
}