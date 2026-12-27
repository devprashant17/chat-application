//@ts-ignore
export default function Outgoingmsg(props){
    return <div className="flex justify-end">
        <div className="whitespace-pre-wrap bg-[#B7F0D0] text-[#112B21] p-3 pr-4 pl-4 mt-2 rounded-2xl rounded-br-sm inline-block ">
            <div className=" max-w-[22vw]">
                {props.msg}
            </div>
        </div>
    </div>
}