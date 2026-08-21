import http from 'http';

function makeRequest(options, postData) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });
    req.on('error', reject);
    if (postData) {
      req.write(JSON.stringify(postData));
    }
    req.end();
  });
}

async function run() {
  console.log("=== GET ALL CHILDREN ===");
  let res = await makeRequest({ host: 'localhost', port: 3000, path: '/api/children?familyId=fam_1', method: 'GET' });
  console.log("Children:", res.body.children.map(c => c.name));

  for (let c of res.body.children) {
    if (c.name !== 'Test Child 1' && c.name !== 'Test Child 2') {
       await makeRequest({
          host: 'localhost', port: 3000, path: `/api/children/${c.id}?familyId=fam_1`, method: 'DELETE'
       });
       console.log("Deleted", c.name);
    }
  }
  
  res = await makeRequest({ host: 'localhost', port: 3000, path: '/api/children?familyId=fam_1', method: 'GET' });
  console.log("Count after delete:", res.body.count);

  console.log("\n=== TEST: Add 1st Child (Should Succeed) ===");
  res = await makeRequest({
    host: 'localhost', port: 3000, path: '/api/children', method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { name: 'Test Child 1', age: 10, grade: 4, avatar: '👦', interests: ['Math'], familyId: 'fam_1' });
  console.log("Add 1 Status:", res.status, "Success:", res.body.success);

  console.log("\n=== TEST: Add 2nd Child (Should Succeed) ===");
  res = await makeRequest({
    host: 'localhost', port: 3000, path: '/api/children', method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { name: 'Test Child 2', age: 11, grade: 5, avatar: '👦', interests: ['Science'], familyId: 'fam_1' });
  console.log("Add 2 Status:", res.status, "Success:", res.body.success);

  console.log("\n=== TEST: Add 3rd Child (Should be blocked - limit is 2) ===");
  res = await makeRequest({
    host: 'localhost', port: 3000, path: '/api/children', method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { name: 'Test Child 3', age: 11, grade: 5, avatar: '👦', interests: ['Science'], familyId: 'fam_1' });
  console.log("Add 3 Status:", res.status, "Code:", res.body.code);

}
run().catch(console.error);
