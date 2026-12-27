import { Dot,Ellipsis } from 'lucide-react';

export default function App(){
  return <div className="flex justify-center mt-20 ">
    <div className="h-[80vh] w-[35vw] grid grid-rows-[1fr_7fr] ">
      <div className="bg-[#22282B] text-slate-100 rounded-t-3xl p-4 pr-7 pl-7 border border-slate-500">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="h-12 w-12 mr-6 bg-[#243B32] rounded-xl flex justify-center items-center">#</div>
            <div>
              <div className="ml-3 font-bold">Studio Chat</div>
              <div className="text-[14px] text-slate-300 flex"><Dot /> 3 members online </div>
            </div>
          </div>
          <div className="h-9 w-9 border border-slate-500 rounded-xl flex justify-center items-center"><Ellipsis className='text-slate-300'/></div>
        </div>
      </div>
      <div className="bg-[#131618] rounded-b-3xl text-slate-100 border border-slate-500">
          Chat
      </div>
    </div>
  </div>
}