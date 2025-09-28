// Allow to return a value from a key-value pair object searching for the key
module.exports.match = function match(input, obj) {
  const matched = Object.keys(obj).find((key) => input.toLowerCase().search(key) > -1);
  return obj[matched] || null;
}

module.exports.getKeys =

module.exports.isAKeyword = function isAKeyword(input, data) {
  function getKeys(obj) {
    return Object.keys(obj);
  }

  let keys = getKeys(data);
  return keys.includes(input);
}
