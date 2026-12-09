async function onlineLoadCollection(name){if(!db)return [];const snap=await db.collection(name).get();return snap.docs.map(d=>({id:d.id,...d.data()}))}
async function onlineAdd(name,data){if(!db)return null;const ref=await db.collection(name).add({...data,createdAt:firebase.firestore.FieldValue.serverTimestamp()});return ref.id}
async function onlineSet(name,id,data){if(!db)return false;await db.collection(name).doc(id).set(data,{merge:true});return true}
async function onlineUpdate(name,id,data){if(!db||!id)return false;await db.collection(name).doc(id).set({...data,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});return true}
async function onlineDelete(name,id){if(!db)return false;await db.collection(name).doc(id).delete();return true}
async function onlineClear(name){if(!db)return false;const snap=await db.collection(name).get();const batch=db.batch();snap.docs.forEach(d=>batch.delete(d.ref));await batch.commit();return true}
