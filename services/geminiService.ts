
import { GoogleGenAI } from "@google/genai";
import { SearchResult, UserLocation, ResourceType } from "../types";

export const searchResources = async (
  query: string,
  type: ResourceType,
  userLoc?: UserLocation
): Promise<SearchResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const config: any = {
    tools: [{ googleMaps: {} }],
  };

  if (userLoc) {
    config.toolConfig = {
      retrievalConfig: {
        latLng: {
          latitude: userLoc.latitude,
          longitude: userLoc.longitude
        }
      }
    };
  }

  const typeLabels = {
    location: "สถานที่ถ่ายทำนอกสถานที่ (Outdoor/Indoor Locations)",
    studio: "สตูดิโอถ่ายทำระดับมืออาชีพ (Production Studios)"
  };

  const nearbyContext = userLoc 
    ? "เน้นค้นหาสถานที่หรือสตูดิโอที่อยู่ใกล้กับตำแหน่งพิกัดที่ระบุมากที่สุดเพื่อให้สะดวกต่อทีมงาน" 
    : "ค้นหาพิกัดยอดนิยมในไทยที่เปิดให้เช่าสำหรับงานโปรดักชั่น";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `คุณเป็นผู้เชี่ยวชาญด้านการจัดหาสถานที่ (Location Manager) ในไทย 
                 หน้าที่คือช่วยหา ${typeLabels[type]} สำหรับโจทย์: "${query}". 
                 
                 ${nearbyContext}

                 คำแนะนำการตอบ:
                 1. คุณต้องใช้เครื่องมือ Google Maps เพื่อค้นหาและแนะนำสถานที่จริงหรือสตูดิโอในไทยให้ได้ "อย่างน้อย 9-10 แห่ง" ที่เปิดให้เช่าถ่ายทำ
                 2. ตรวจสอบให้แน่ใจว่าสถานที่ทุกแห่งที่แนะนำมีข้อมูลพิกัดหรือชื่อสถานที่ที่ชัดเจนเพื่อให้ระบบดึงข้อมูลมาแสดงเป็นบัตรข้อมูล (Cards) ได้
                 3. หากมีข้อมูลพิกัดผู้ใช้ ให้แสดงรายการที่อยู่ใกล้เคียงก่อน
                 4. ระบุจุดเด่นของสถานที่ เช่น สไตล์แสง พิกัดที่จอดรถ หรือสิ่งอำนวยความสะดวก
                 5. ตอบเป็นภาษาไทยด้วยน้ำเสียงที่เป็นมืออาชีพและเข้าใจหัวอกคนทำงานกองถ่าย`,
      config,
    });

    return {
      text: response.text || "ไม่พบข้อมูลที่ต้องการในขณะนี้",
      groundingChunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini search failed:", error);
    throw error;
  }
};
