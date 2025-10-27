import PropTypes from 'prop-types'
import { useSearchParams } from 'react-router-dom'

const CategoryBox = ({ label, icon: Icon }) => {
  const [params] = useSearchParams()
  const selected = params.get('category') === label

  return (
    <div
      className={`
      flex flex-col items-center justify-center gap-2
      px-4 py-3
      cursor-pointer
      rounded-xl
      whitespace-nowrap
      transition-all duration-200
      border
      hover:shadow-md hover:-translate-y-1
      ${
        selected
          ? 'border-rose-500 text-rose-600 bg-rose-50'
          : 'border-gray-200 text-gray-500 hover:text-black'
      }
      `}
    >
      <Icon size={24} />
      <span className="text-xs font-medium">{label}</span>
    </div>
  )
}

CategoryBox.propTypes = {
  label: PropTypes.string,
  icon: PropTypes.elementType,
}

export default CategoryBox
