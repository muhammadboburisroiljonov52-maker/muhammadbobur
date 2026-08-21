const http = require('http');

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
  console.log("=== TEST 1: Check Current Children ===");
  let res = await makeRequest({ host: 'localhost', port: 3000, path: '/api/children?familyId=fam_1', method: 'GET' });
  console.log("Initial count:", res.body.count);

  console.log("\n=== TEST 2: Add 1st Child (Should Succeed) ===");
  res = await makeRequest({
    host: 'localhost', port: 3000, path: '/api/children', method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { name: 'Test Child 1', age: 10, grade: 4, avatar: '👦', interests: ['Math'], familyId: 'fam_1' });
  console.log("Add 1 Status:", res.status, "Success:", res.body.success);
  let child1 = res.body.child?.id;

  console.log("\n=== TEST 3: Add 2nd Child (Should be blocked - limit is 2, currently 2) ===");
  res = await makeRequest({
    host: 'localhost', port: 3000, path: '/api/children', method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { name: 'Test Child 2', age: 11, grade: 5, avatar: '👦', interests: ['Science'], familyId: 'fam_1' });
  console.log("Add 2 Status:", res.status, "Code:", res.body.code);

  console.log("\n=== TEST 4: Delete the first original child ===");
  // Fetch again to get the original child
  res = await makeRequest({ host: 'localhost', port: 3000, path: '/api/children?familyId=fam_1', method: 'GET' });
  let origChild = res.body.children.find(c => c.name === 'Jasur Ismoilov');
  if (origChild) {
    res = await makeRequest({
      host: 'localhost', port: 3000, path: `/api/children/${origChild.id}?familyId=fam_1`, method: 'DELETE'
    });
    console.log("Delete orig Status:", res.status, "Success:", res.body.success, "Count now:", res.body.count);
  }

  console.log("\n=== TEST 5: Try Delete with wrong family ID ===");
  res = await makeRequest({
    host: 'localhost', port: 3000, path: `/api/children/${child1}?familyId=fam_2`, method: 'DELETE'
  });
  console.log("Delete wrong family Status:", res.status, "Message:", res.body.message);

  console.log("\n=== TEST 6: Verify final state ===");
  res = await makeRequest({ host: 'localhost', port: 3000, path: '/api/children?familyId=fam_1', method: 'GET' });
  console.log("Final count:", res.body.count);
}
run().catch(console.error);
