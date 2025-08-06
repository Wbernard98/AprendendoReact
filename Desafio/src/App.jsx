
// Dados de exemplo para o produto. Em uma aplicação real, isso viria de uma API.
const productData = {
  name: 'Fone de Ouvido Bluetooth',
  description: 'Fone de ouvido sem fio com cancelamento de ruído e alta fidelidade de som.',
  price: 299.9,
  imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
};

function App() {
  return (
    <>
      {/* Centralizamos a lógica de renderização do produto aqui */}
      <Product
        name={productData.name}
        description={productData.description}
        price={productData.price}
        imageUrl={productData.imageUrl}
      />
    </>
  )
}

export default App