import * as echarts from 'echarts';

const TotalAlertas = () => {

  const dias = '96'
  const frentes = '22'
  const horas = '7.590'

  const pizzaChart = () => {

  }

  return (
    <div className="flex flex-1 gap-6 px-2 pb-2 overflow-hidden">
      <div className="flex flex-col w-[50%]">
        <div className="flex items-center justify-start text-white text-nowrap">
          <h1 className="text-[14px] font-bold">Dias sem acidente:</h1>
          <p className="text-[14px] ml-1">{dias} dias</p>
        </div>
        <div className="flex items-center justify-start text-white text-nowrap">
          <h1 className="text-[14px] font-bold">Quantidade de frentes:</h1>
          <p className="text-[14px] ml-1">{frentes} frentes</p>
        </div>
        <div className="flex items-center justify-start text-white text-nowrap">
          <h1 className="text-[14px] font-bold">Horas monitoradas:</h1>
          <p className="text-[14px] ml-1">{horas} horas</p>
        </div>
      </div>
      <div className="flex-1 bg-red-500">a</div>
    </div>
  )
}

export default TotalAlertas