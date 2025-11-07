const Slot = ({ ch, onClick }) => {
  const slotBaseClass = "w-14 h-14 flex justify-center items-center rounded-full bg-white border-2 border-blue-900 cursor-pointer";

  let pieceClass = "w-[85%] h-[85%] rounded-full shadow-inner";

  if (ch === 'X') {
    pieceClass += " bg-blue-500";
  } else if (ch === 'O') {
    pieceClass += " bg-green-500";
  }

  return (
    <div
      className={slotBaseClass}
      onClick={onClick}
    >
      {ch && <div className={pieceClass} />}
    </div>
  )
}

export default Slot;