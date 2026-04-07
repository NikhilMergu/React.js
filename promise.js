function fetchDataPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("✅ Data fetched using Promise!");
    }, 1000);
  });
}

fetchDataPromise().then(result => console.log(result));