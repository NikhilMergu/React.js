export default function Header() {
  return (
    <header style={{display: 'flex', alignItems: 'center', padding: '1rem', background: '#f5f5f5'}}>
      <img 
        src="/logo (2).png" 
        alt="Logo" 
        style={{height: '40px', marginRight: '1rem'}} 
      />
      <h1>TG Store</h1>
    </header>
  );
}