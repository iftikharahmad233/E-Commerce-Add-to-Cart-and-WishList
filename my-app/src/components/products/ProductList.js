import Jeans from '../../assets/jeans.png'
import Shirt from '../../assets/shirt.png'
import Hoodie from '../../assets/hoodie.png'
import LeatherJacket from '../../assets/leather-jacket.png'
import Skirt from '../../assets/skirt.png'
import SleepSuit from '../../assets/sleepsuit.png'
import Dress from '../../assets/dress.png'
import skater from '../../assets/skater.png'
import sweater from '../../assets/sweater.png'   // ✅ fixed
import BabyShirt from '../../assets/baby-shirt.png'
import shirtDress from '../../assets/shirt-dress.png'

const products = [
    {
        id: 1,
        name: 'Jeans',
        price: 49.99,
        oldPrice: 69.99,
        onSale: true,
        newArrival: false,
        image: Jeans,
        category: 'Mens'
    },
    {
        id: 2,
        name: 'Shirt',
        price: 29.99,
        oldPrice: 39.99,
        onSale: true,
        newArrival: false,
        image: Shirt,
        category: 'Mens'
    },
    {
        id: 3,
        name: 'Hoodie',
        price: 59.99,
        oldPrice: 79.99,
        onSale: false,
        newArrival: true,
        image: Hoodie,
        category: 'Mens'
    },
    {
        id: 4,
        name: 'Leather Jacket',
        price: 149.99,
        oldPrice: 199.99,
        onSale: true,
        newArrival: false,
        image: LeatherJacket,
        category: 'Mens'
    },
    {
        id: 5,
        name: 'Skirt',
        price: 39.99,
        oldPrice: 49.99,
        onSale: true,
        newArrival: false,
        image: Skirt,
        category: 'Womens'
    },
    {
        id: 6,
        name: 'Sleep Suit',
        price: 19.99,
        oldPrice: 29.99,
        onSale: false,
        newArrival: true,
        image: SleepSuit,
        category: 'Kids'
    },
    {
        id: 7,
        name: 'Dress',
        price: 59.99,
        oldPrice: 79.99,
        onSale: true,
        newArrival: false,
        image: Dress,
        category: 'Kids'
    },
    {
        id: 8,
        name: 'Skater Dress',
        price: 49.99,
        oldPrice: 69.99,
        onSale: true,
        newArrival: false,
        image: skater,
        category: 'Womens'
    },
    {
        id: 9,
        name: 'Sweater',
        price: 39.99,
        oldPrice: 49.99,
        onSale: false,
        newArrival: true,
        image: sweater,   // ✅ fixed
        category: 'Kids'
    },
    {
        id: 10,
        name: 'Baby Shirt',
        price: 19.99,
        oldPrice: 29.99,
        onSale: true,
        newArrival: false,
        image: BabyShirt,
        category: 'Clothing'
    },
    // copy 6
    {
        id: 11,
        name: 'Shirt Dress',
        price: 19.99,
        oldPrice: 29.99,
        onSale: true,
        newArrival: false,
        image: shirtDress,
        category: 'Womens'
    },
    // copy 4
    {
        id: 12,
        name: 'Leather Jacket',
        price: 149.99,
        oldPrice: 199.99,
        onSale: false,
        newArrival: true,
        image: LeatherJacket,
        category: 'Mens'
    }

]

export default products;