/**
 * Find the matching product by searching products
 * make a array
 * create some objects of products inside this array
 * search any specific product within products
 * use toLowerCase to make it case sensitive
 * use of includes() method.
 */

const products = [
    {id: 1, name: "samsang phone", price: 90000},
    {id: 2, name: "iphone phone", price: 110000},
    {id: 3, name: "lenovo laptop", price: 120000},
    {id: 4, name: "apple tab", price: 60000},
    {id: 5, name: "hp Laptop", price: 75000},
    {id: 6, name: "xiomi phone", price: 20000},
]

function searchProduct(products, search){
        let matched = [];
        // amra indexOf() use kore o search korte parbo but sei ta complex hobe, tai includes use korbo.
    for(const product of products){
        if(product.name.toLowerCase().includes(search.toLowerCase())){ 
            matched.push(product);
        }
    }
    
    return matched;

}
const product = searchProduct(products, "tab");
console.log(product);