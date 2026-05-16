# 💄 NudeMuse - E-commerce Platform

<p align="center">
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
</p>

---

## 💄 Overview

**NudeMuse** is a modern, fully responsive e-commerce platform designed specifically for cosmetics and beauty products. Built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, it features a sleek UI/UX, product catalog, shopping cart functionality, and seamless checkout experience. Demonstrates full-stack web development with modern tooling and best practices for e-commerce applications.

**Perfect for:** E-commerce portfolio projects, full-stack development showcase, product-based businesses.

---

## ✨ Key Features

- 🛍️ **Product Catalog**
  - Beauty products display
  - Product categories
  - Detailed product pages
  - Image galleries
  - Product reviews

- 🛒 **Shopping Cart**
  - Add to cart
  - Update quantities
  - Remove items
  - Cart persistence
  - Price calculation

- 💳 **Checkout Process**
  - Secure checkout
  - Payment integration
  - Address entry
  - Order confirmation
  - Invoice generation

- 👥 **User Management**
  - User registration
  - Login/Authentication
  - Profile management
  - Order history
  - Wishlist

- 📱 **Responsive Design**
  - Mobile-first approach
  - Desktop optimization
  - Tablet compatibility
  - Touch-friendly interface
  - All screen sizes

- 🎨 **Modern UI/UX**
  - Sleek design
  - Smooth animations
  - Intuitive navigation
  - Accessibility compliant
  - Professional appearance

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18+, TypeScript |
| **Styling** | Tailwind CSS |
| **Build Tool** | Vite |
| **State Management** | Redux/Context API |
| **API Client** | Axios |
| **Database** | MongoDB/PostgreSQL |
| **Backend** | Node.js, Express |

---

## 📋 Requirements

```
Node.js: 14.x or higher
npm: 6.x or higher
Git: 2.x or higher
```

---

## 🚀 Installation & Setup

### 1. **Clone Repository**
```bash
git clone https://github.com/ShubhamK-0904/Gayatri-cosmetics.git
cd Gayatri-cosmetics
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Environment Configuration**

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000
VITE_STRIPE_KEY=your_stripe_key
```

### 4. **Run Development Server**
```bash
npm run dev
```

Visit: `http://localhost:5173`

---

## 📁 Project Structure

```
gayatri-cosmetics/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CartItem.tsx
│   │   ├── Checkout.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Products.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── Cart.tsx
│   │   └── Checkout.tsx
│   ├── services/
│   │   ├── api.ts
│   │   └── auth.ts
│   ├── store/
│   │   └── redux/
│   ├── App.tsx
│   └── index.css
├── public/
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 🎯 Main Pages

### **1. Home Page**
- Hero section
- Featured products
- Category showcase
- Customer testimonials
- Newsletter signup

### **2. Products Page**
- Product grid
- Filtering by category
- Search functionality
- Sorting options
- Pagination

### **3. Product Detail**
- Large product image
- Product description
- Price and availability
- Customer reviews
- Related products

### **4. Shopping Cart**
- Cart items list
- Quantity adjustment
- Price summary
- Discount codes
- Proceed to checkout

### **5. Checkout**
- Shipping address
- Payment method
- Order review
- Confirmation page
- Invoice download

---

## 💻 Component Examples

### **Product Card Component**
```tsx
interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    setIsAdded(true);
    // Add to cart logic
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
      <h3 className="text-lg font-bold mt-4">{product.name}</h3>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xl font-bold text-pink-600">${product.price}</span>
        <span className="text-yellow-400">★ {product.rating}</span>
      </div>
      <button
        onClick={handleAddToCart}
        className={`w-full mt-4 py-2 rounded transition ${
          isAdded ? 'bg-green-600' : 'bg-pink-600 hover:bg-pink-700'
        } text-white`}
      >
        {isAdded ? '✓ Added' : 'Add to Cart'}
      </button>
    </div>
  );
}
```

### **Shopping Cart Component**
```tsx
export default function ShoppingCart() {
  const [cartItems, setCartItems] = useState([]);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <>
          <div className="grid gap-4 mb-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-gray-100 p-4 rounded">
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-gray-600">Qty: {item.quantity}</p>
                </div>
                <span className="text-xl font-bold">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-100 p-6 rounded mb-4">
            <div className="flex justify-between text-xl font-bold">
              <span>Total:</span>
              <span className="text-pink-600">${total}</span>
            </div>
          </div>
          
          <button className="w-full bg-pink-600 text-white py-3 rounded hover:bg-pink-700">
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}
```

---

## 🎨 Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary** | #EC407A | Buttons, links |
| **Secondary** | #F06292 | Hover states |
| **Accent** | #FFB74D | Highlights |
| **Dark** | #212121 | Text |
| **Light** | #FAFAFA | Background |

---

## 📊 E-Commerce Features

- ✅ Product search and filtering
- ✅ Shopping cart management
- ✅ User authentication
- ✅ Order management
- ✅ Payment integration
- ✅ Review and ratings
- ✅ Wishlist
- ✅ Inventory tracking

---

## 🔒 Security Features

- ✅ HTTPS encryption
- ✅ Payment gateway security
- ✅ User authentication (JWT)
- ✅ Input validation
- ✅ XSS prevention
- ✅ CSRF protection

---

## 📱 Responsive Breakpoints

```
Mobile: 320px - 640px
Tablet: 641px - 1024px
Desktop: 1025px+
```

---

## 🚀 Deployment

### **Production Build**
```bash
npm run build
```

### **Vercel Deployment**
```bash
npm install -g vercel
vercel deploy
```

---

## 🎓 Learning Outcomes

Master these concepts:
- ✅ E-commerce platform development
- ✅ React component architecture
- ✅ State management with Redux
- ✅ API integration
- ✅ Payment gateway integration
- ✅ Authentication systems
- ✅ Responsive design
- ✅ Performance optimization

---

## 📊 Project Stats

| Metric | Value |
|--------|-------|
| **Products** | 100+ |
| **Categories** | 10+ |
| **Pages** | 8+ |
| **Components** | 20+ |

---

## 🚀 Future Enhancements

- [ ] Inventory management
- [ ] Admin dashboard
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Coupon system
- [ ] Loyalty program
- [ ] AR try-on feature

---

## 🤝 Contributing

Contributions welcome!
1. Fork repository
2. Create feature branch
3. Add improvements
4. Submit pull request

---

## 📝 License

MIT License - see LICENSE file

---

## 👨‍💻 Author

**Shubham Kadam**
- GitHub: [@ShubhamK-0904](https://github.com/ShubhamK-0904)
- LinkedIn: [Shubham Kadam](https://www.linkedin.com/in/shubham-kadam-b8856031a/)
- Email: shubham85kadam@gmail.com

---

<p align="center">
  <strong>⭐ Love shopping? Give it a star! ⭐</strong>
</p>

<p align="center">
  Made with ❤️ by Shubham Kadam | Last Updated: May 2026
</p>
