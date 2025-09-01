export default function Card ({el}) {
    // console.log(el.image.src);
    
    return(
        <div className="">
            <img className="w-[200px] h-[150px]" src = {`http://localhost:3000/${el.image.src}`}/>
            <div>{el.title}</div>
        </div>
    )
}