const Lines = () => {
    return (  
        <div className="lines flex justify-around items-center">
            <div className="w-[40%] h-0.5 bg-[hsl(217,19%,38%)]"></div>
            <div className="vertical-lines flex justify-between items-center">
                <div className="w-1 h-4 bg-[hsl(217,19%,38%)] me-1 rounded"></div>
                <div className="w-1 h-4 bg-[hsl(217,19%,38%)] rounded"></div>
            </div>
            <div className="w-[40%] h-0.5 bg-[hsl(217,19%,38%)]"></div>
            
        </div>
    );
}
 
export default Lines;