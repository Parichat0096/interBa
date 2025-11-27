// CRUD any items
// GET
async function getItems(url) {
    try{
        const res = await fetch(url)
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json()
        return data ?? []
    }catch(error){
        throw new Error(error)
    }
}

//POST DECLARE PLAN
async function addDeclare(url, item){
    try{
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(item),
        })
        const data = await res.json()
        if(!res.ok){
            // Sprint 4: เพิ่มเช็ค 403 (Reservation Closed)
            if (res.status === 403) {
                throw { status: 403, message: data.message };
            }
            
            // Logic เดิม
            if(res.status === 409){
                throw new Error('You may have declared study plan already. Please check again.');
            } else{
                throw new Error('There is a problem. Please try again later.')
            }
        }
        return data
    }catch(error){
        if (error.status === 403) throw error; // ส่งต่อ object error 403
        if (error instanceof TypeError) { 
            throw new Error('There is a problem. Please try again later.');
        }
        throw new Error(error.message)
    }
}

//PUT DECLARE PLAN
async function changeDeclare(url, item){
    try{
        const res = await fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(item),
        })
        const data = await res.json()
        if(!res.ok){
            // Sprint 4: เพิ่มเช็ค 403
            if (res.status === 403) {
                throw { status: 403, message: data.message };
            }

            // Logic เดิม
            if(res.status === 404){
                throw new Error(data.message);
            }
            if(res.status === 409){
                throw new Error(data.message);
            }
            else{
                throw new Error('There is a problem. Please try again later.')
            }
        }
        return data
    }catch(error){
        if (error.status === 403) throw error;
        if (error instanceof TypeError) { 
            throw new Error('There is a problem. Please try again later.');
        }
        throw new Error(error.message)
    }
}

//DELETE DECLARED PLAN //pbi 6
async function delDeclared(url){
    try{
        const res = await fetch(url, {method: 'DELETE'})
        
        // Handle content type for JSON response (เผื่อบางที 200 ส่ง json กลับมาตาม PBI 7)
        const contentType = res.headers.get("content-type");
        let data = null;
        if (contentType && contentType.indexOf("application/json") !== -1) {
            data = await res.json();
        }

        // Logic เดิม (Success Case)
        if (res.status === 204 || (res.status === 200 && data)){
            throw new Error ('Declaration cancelled.')
        } else if(!res.ok){
            // Sprint 4: เพิ่มเช็ค 403
            if (res.status === 403) {
                throw { status: 403, message: data?.message || "Reservation closed." };
            }

            // Logic เดิม
            if(res.status === 404){
                throw new Error (data?.message || 'Error')
            }
            if(res.status === 409){
                throw new Error (data?.message || 'Error')
            }
            else{
                throw new Error ('There is a problem. Please try again later.')
            }
        }
        return data
    }catch (error) {
        if (error.status === 403) throw error;
        if (error instanceof TypeError) {  
            throw new Error('There is a problem. Please try again later.');
        }
        throw new Error (error.message)
    }
}

// --- NEW FUNCTIONS FOR SPRINT 4 (Reservation) ---

// Generic POST (สำหรับ PBI 9 Reserve Course)
async function postData(url, item) {
    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item),
        });
        const data = await res.json();
        if (!res.ok) {
            // 403 = Period Closed, 409 = Logic Error (Credit limit, etc.)
            if (res.status === 403 || res.status === 409) {
                 throw { status: res.status, message: data.message };
            }
            throw new Error('There is a problem. Please try again later.');
        }
        return data;
    } catch (error) {
        if (error.status) throw error;
        if (error instanceof TypeError) throw new Error('There is a problem. Please try again later.');
        throw error;
    }
}

// Generic DELETE (สำหรับ PBI 10 Remove Reservation)
async function deleteData(url) {
    try {
        const res = await fetch(url, { method: 'DELETE' });
        if (!res.ok) {
             const data = await res.json();
             if (res.status === 403 || res.status === 409 || res.status === 404) {
                  throw { status: res.status, message: data.message };
             }
             throw new Error('There is a problem. Please try again later.');
        }
        return true; 
    } catch (error) {
        if (error.status) throw error;
        if (error instanceof TypeError) throw new Error('There is a problem. Please try again later.');
        throw error;
    }
}

export {getItems, addDeclare, changeDeclare, delDeclared, postData, deleteData }