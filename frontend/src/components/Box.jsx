const Box = (props) => {

  const {lable, bgColor, textColor, large} = props
console.log(large)
  return (
    <div style={{
      background: bgColor,
      color: textColor,
      fontSize: large ? "40px" : "12px"
    }}>{lable}</div>
  )
}

export default Box;