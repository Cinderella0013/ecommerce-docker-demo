import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image_url: 'https://placehold.co/600x400'
  });

  // 1. โหลดสินค้าเมื่อเปิดเว็บ
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // 2. ฟังก์ชันเพิ่มสินค้า
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return alert("กรุณากรอกชื่อและราคา");

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert("เพิ่มสินค้าสำเร็จ!");
        setFormData({ ...formData, name: '', price: '', description: '' }); // ล้างฟอร์ม
        fetchProducts(); // โหลดข้อมูลใหม่ทันที
      }
    } catch (err) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>🏪 My Super Store</h1>
      
      {/* --- ส่วนฟอร์มเพิ่มสินค้า --- */}
      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3>➕ เพิ่มสินค้าใหม่</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', gridTemplateColumns: '1fr 1fr' }}>
          <input 
            type="text" placeholder="ชื่อสินค้า" 
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            style={{ padding: '8px' }}
          />
          <input 
            type="number" placeholder="ราคา" 
            value={formData.price}
            onChange={e => setFormData({...formData, price: e.target.value})}
            style={{ padding: '8px' }}
          />
          <input 
            type="text" placeholder="รายละเอียด" 
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
            style={{ gridColumn: '1 / -1', padding: '8px' }}
          />
          <button type="submit" style={{ gridColumn: '1 / -1', padding: '10px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>
            บันทึกสินค้า
          </button>
        </form>
      </div>

      {/* --- ส่วนแสดงรายการสินค้า --- */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{product.name}</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>{product.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                <span style={{ color: 'green', fontWeight: 'bold', fontSize: '18px' }}>฿{product.price}</span>
                <button style={{ padding: '5px 10px', background: 'orange', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>ใส่ตะกร้า</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App