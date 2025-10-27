import Container from '../Shared/Container'
import CategoryBox from './CategoryBox'
import { categories } from './CategoriesData.js'

const Categories = () => {
  return (
    <div className="bg-white/80 backdrop-blur-md border-b shadow-sm w-full">
      <Container>
        <div className="pt-3 pb-4 flex items-center gap-6 overflow-x-auto hide-scrollbar">
          {categories.map((item) => (
            <CategoryBox
              key={item.label}
              label={item.label}
              icon={item.icon}
            />
          ))}
        </div>
      </Container>
    </div>
  )
}

export default Categories
