//@ts-ignore
export default function Incomingmsg(props){
    return <div>
        <div className="bg-[#22282B] p-3 pr-4 pl-4 mt-2 rounded-xl inline-block">
            <div className=" max-w-[22vw]">
                {props.msg}
            </div>
        </div>
    </div>
}