import NavBar from "./NavBar"
import TotalAlertas from "./TotalAlertas"
import Notificacao from "./Notificacao"
import NotificacaoTempo from "./NotificacaoTempo"
import AnaliseObras from "./AnaliseObras"

const Content = () => {
    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className="h-[90vh] w-[90%] bg-[#20252B] rounded-l-xl rounded-b-xl flex flex-col shadow-[30px_30px_120px_#000000] z-1 relative">
                <div className="flex h-[80px] w-full items-center px-6">
                    <NavBar />
                    <form className="ml-auto flex pr-6 text-white text-sm font-semibold tracking-widest">
                        <input type="radio" name="date" />
                            <span className="pr-12 pl-1">ANO</span>
                        <input type="radio" name="date" />
                        <span className="pl-1">MÊS</span>
                    </form>
                </div>
                <div className="flex flex-1 gap-4 px-6 pb-6 overflow-hidden">
                    <div className="flex flex-col gap-4 w-[35%]">
                        <div className="bg-[#161B22] rounded-lg p-4 flex-1 border border-white/10">
                            <span className="text-white/50 text-xs tracking-widest uppercase">Total de Alertas</span>
                            <div className="w-full h-0.5 bg-[#2F3032] opacity-80"></div>
                            <div className="flex items-center justify-center h-full">
                                <TotalAlertas />
                            </div>
                        </div>
                        <div className="bg-[#161B22] rounded-lg p-4 flex-[2] border border-white/10">
                            <span className="text-white/50 text-xs tracking-widest uppercase">Notificações Por</span>
                            <div className="w-full h-0.5 bg-[#2F3032] opacity-80"></div>
                            <div className="flex items-center justify-center h-full">
                                <Notificacao />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4 flex-1">
                        <div className="bg-[#161B22] rounded-lg p-4 flex-[2] border border-white/10 relative">
                            <span className="text-white/50 text-xs tracking-widest uppercase">Análise das Obras</span>
                            <div className="absolute top-4 right-4 flex gap-4 text-white/50 text-xs tracking-widest">
                                <span>MAPA</span>
                                <span>SATÉLITE</span>
                            </div>
                            <div className="w-full h-0.5 bg-[#2F3032] opacity-80"></div>
                            <div className="flex items-center justify-center h-full">
                                <AnaliseObras />
                            </div>
                        </div>
                        <div className="bg-[#161B22] rounded-lg p-4 flex-[2] border border-white/10">
                            <span className="text-white/50 text-xs tracking-widest uppercase">Notificações ao Longo do Tempo</span>
                            <div className="w-full h-0.5 bg-[#2F3032] opacity-80"></div>
                            <div className="flex items-center justify-center h-full">
                                <NotificacaoTempo />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute right-[2.5rem] top-[2.9rem] grid grid-cols-1 gap-5 z-2">
                <div className="w-14 h-40 bg-[#04A7E1] rounded-r-2xl">
                    <button className="vertical-text titulo text-white w-full h-full flex items-center justify-center">
                        <a href="#">Alertas</a>
                    </button>
                </div>
                <div className="w-14 h-40 bg-[#163880] rounded-r-2xl">
                    <button className="vertical-text titulo text-white w-full h-full flex items-center justify-center">
                        <a href="#">Dados</a>
                    </button>
                </div>
                <div className="w-14 h-40 bg-[#163880] rounded-r-2xl">
                    <button className="vertical-text titulo text-white w-full h-full flex items-center justify-center">
                        <a href="#">Tabela</a>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Content