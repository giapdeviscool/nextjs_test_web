import axios from "axios";
import { Message } from "@/types/Message";

const getMessage = async () => {
    try {
        const response = await axios.get("http://localhost:8080/message");
        return response.data;
    } catch (error) {
        console.error("Failed to fetch message:", error);
        throw error;
    }
}

export default getMessage