let myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("✅ Task completed!");
  } else {
    reject("❌ Task failed!");
  }
});

myPromise
  .then(result => console.log(result))  // Runs if resolved
  .catch(error => console.log(error))   // Runs if rejected
  .finally(() => console.log("Promise finished."));
