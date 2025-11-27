// CRUD
import { getItems, addDeclare, changeDeclare, delDeclared, postData, deleteData } from "./myLib/fetchUtils.js";

// --- SPRINT 3: EXISTING FUNCTIONS (ของเดิม) ---

// GET Plans
async function loadPlans(){
    try{
        const plans = await getItems(`${import.meta.env.VITE_API_URL}/study-plans`)
        return plans ?? []
    }catch(error){
        return []
    }
}

// GET Declared Plan
async function getIdDeclared(id){
    try{
        const declared = await getItems(`${import.meta.env.VITE_API_URL}/students/${id}/declared-plan`)
        return declared
    }catch(error){
        // console.log(error)
        return null
    }
}

// POST Declare
async function postDeclare(studentId, item){
    // ส่งต่อให้ UI (reserve.js) จัดการ Error เอง
    return await addDeclare(`${import.meta.env.VITE_API_URL}/students/${studentId}/declared-plan`, item)
}

// PUT Declare
async function putDeclare(studentId, item){
    return await changeDeclare(`${import.meta.env.VITE_API_URL}/students/${studentId}/declared-plan`, item)
}

// DELETE Declare
async function deleteDeclared(studentId){
    return await delDeclared(`${import.meta.env.VITE_API_URL}/students/${studentId}/declared-plan`)
}

// --- SPRINT 4: NEW FUNCTIONS (ส่วนที่เพิ่มใหม่) ---

// PBI 11: ดึงข้อมูลช่วงเวลาจอง (Period)
async function getReservationPeriods() {
    try {
        // เรียก API: /reservation-periods
        return await getItems(`${import.meta.env.VITE_API_URL}/reservation-periods`);
    } catch (error) {
        console.error("Error loading periods:", error);
        // คืนค่า Default ป้องกันเว็บพัง
        return { currentPeriod: null, nextPeriod: null };
    }
}

// PBI 9: ดึงรายวิชาที่เปิดสอน (Course Offerings)
async function getCourseOfferings() {
    try {
        // เรียก API: /course-offerings-plans
        return await getItems(`${import.meta.env.VITE_API_URL}/course-offerings-plans`);
    } catch (error) {
        console.error("Error loading courses:", error);
        return { courseOfferings: [] };
    }
}

// PBI 9: ดึงรายการวิชาที่นักศึกษาจองแล้ว
async function getStudentReservations(studentId) {
    try {
        // เรียก API: /students/{id}/reservations
        return await getItems(`${import.meta.env.VITE_API_URL}/students/${studentId}/reservations`);
    } catch (error) {
        console.error("Error loading reservations:", error);
        return { reservedCourses: [], reservedCredits: 0 };
    }
}

// PBI 9: จองวิชา (Reserve Course)
async function createReservation(studentId, courseOfferingId) {
    // ใช้ postData (Generic POST)
    return await postData(`${import.meta.env.VITE_API_URL}/students/${studentId}/reservations`, { courseOfferingId });
}

// PBI 10: ถอนรายวิชา (Remove Reservation)
async function removeReservation(studentId, courseOfferingId) {
    // ใช้ deleteData (Generic DELETE)
    return await deleteData(`${import.meta.env.VITE_API_URL}/students/${studentId}/reservations/${courseOfferingId}`);
}

// Export ทุกฟังก์ชันออกไปให้ reserve.js ใช้
export { 
    loadPlans, getIdDeclared, postDeclare, putDeclare, deleteDeclared,
    // Export ของใหม่ Sprint 4
    getReservationPeriods, getCourseOfferings, getStudentReservations, createReservation, removeReservation
}