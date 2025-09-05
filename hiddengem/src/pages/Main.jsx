import { useEffect, useState } from "react"
import Card from "../components/Card"
import { sortPlacesByDistance } from "../loc/loc.js"

export function Main() {
    const [hiden, setHiden] = useState([])
    const [favorite, setFavorite] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [iserror, setIsError] = useState(false)
    const [isLoadingFav, setIsLoadingFav] = useState(true)
    const [iserrorFav, setIsErrorFav] = useState(false)

    const [isModal, setIsModal] = useState(true)
    const [elId, setElId] = useState(null)

    useEffect(() => {
        if(hiden.length === 0) return;
        navigator.geolocation.getCurrentPosition((position) => {
            setHiden(sortPlacesByDistance(hiden, position.coords.latitude, position.coords.longitude))
            setIsLoading(false)
        }, (error) => {
            console.error('실패', error)
            setIsLoading(true)
        }) 
    }, [hiden])

    useEffect(() => {
        async function fe() {
            try{
                const res = await fetch('http://localhost:3000/places')
                if (!res.ok) {
                    throw new Error(`${res.status} 잘못된 경로입니다.`);
                }
                const data = await res.json()
                // console.log('data',data)
                setHiden(data.places)
                // console.log('dataP',data.places)
                setIsLoading(false)
            }catch(error){
                console.error(error)
                setIsError(true)
            }
        }
        fe();
    }, [])
        // console.log(hiden)
        
    useEffect(() => {
        async function favorite2() {
            try{
                const res = await fetch('http://localhost:3000/users/places')
                if (!res.ok) {
                    throw new Error(`${res.status} 잘못된 경로입니다.`);
                }
                const data = await res.json()
                setFavorite(data.places)
                setIsLoadingFav(false)
            }catch(error){
                console.error(error)
                setIsErrorFav(true)
            }
        }
        favorite2();
    }, [])

    async function fav(place) {
        try{
            await fetch('http://localhost:3000/users/places',{
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ place })
            })

            const res = await fetch('http://localhost:3000/users/places');
            const data = await res.json();
            setFavorite(data.places);
        }catch(error){
            console.error(error)
        }
    }

    async function undo(placeId) {
        try{
            await fetch(`http://localhost:3000/users/places/${placeId}`,{
                method: 'DELETE',
            })

            const res = await fetch('http://localhost:3000/users/places');
            const data = await res.json();
            setFavorite(data.places);
        }catch(error){
            console.error(error)
        }
    }

    function modal(elId){
        setIsModal(false)
        setElId(elId)
    }

    return(
        <div className='flex flex-col w-4/5 mx-auto gap-1'>
            {isModal? <div></div> :
            <div className=" fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="flex flex-col bg-white rounded-lg w-[300px] p-6 gap-4">
                    <div>진짜 삭제하시겠습니까?</div>
                    <div className="flex justify-between">
                        <div className="flex gap-1">
                            <button className="bg-gray-400 p-2 rounded-lg" onClick={() => {setIsModal(true); setElId(null)}}>취소</button>
                            <button className="items-end bg-red-700 p-2 rounded-lg" onClick={() => {undo(elId); setIsModal(true); setElId(null)}}>확인</button>
                        </div>
                    </div>
                </div>
            </div>}
            <section className='flex flex-col gap-[10px] border-2 p-[10px]'>
            <h2 className='text-center'>찜한 맛집</h2>
            {
                iserrorFav ? <div>잘못된 경로입니다.</div> :
                isLoadingFav ? <div className="flex justify-center items-center">맛집들을 모아오고 있어요</div> :
                <div className='grid grid-cols-[repeat(5,minmax(100px,1fr))] justify-items-center gap-[10px]'>
                    {favorite.map((el) => <Card key = {el.id} el = {el} banana={() => modal(el.id)}/>)}
                </div>
            }
            </section>

            <section className='flex flex-col gap-[10px] border-2 p-[10px]'>
            <h2 className='text-center'>맛집 목록</h2>
            {
                iserror ? <div>잘못된 경로입니다.</div> :
                isLoading ? <div className="flex justify-center items-center">맛집들을 모아오고 있어요</div> :
                <div className='grid grid-cols-[repeat(5,minmax(100px,1fr))] justify-items-center gap-[10px]'>
                    {hiden.map((el) => <Card key = {el.id} el = {el} banana={() => fav(el)}/>)}
                </div>
            }
            </section>
        </div>
    )
}