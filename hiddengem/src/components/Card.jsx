export default function Card ({el, banana}) {
    // console.log(el.image.src);
    
    return(
        <div className="relative w-[200px] h-[150px]" onClick={() => banana?.(el)}>
            <img className="w-full h- h-full" src = {`http://localhost:3000/${el.image.src}`}/>
            <div className="p-[4px] text-xs absolute bottom-1 right-1 w-auto text-right bg-amber-400/90 rounded-xl">{el.title}</div>
        </div>
    )
}