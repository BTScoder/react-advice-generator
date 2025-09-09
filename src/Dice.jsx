const Dice = ({onClick}) => {
    return ( 
        <div className="flex items-center justify-center relative top-9">
            <div className="rounded-full bg-[hsl(150,100%,66%)] w-12 text-center flex items-center justify-center h-12">
                <button onClick={onClick} className="cursor-pointer">
                    <img src="public\icon-dice.svg" alt="dice" className="" />
                </button>
            </div>
        </div>
     );
}
 
export default Dice;