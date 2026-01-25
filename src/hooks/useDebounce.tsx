export function useDebounce<T extends (...args : any[])=> void>(
    fn : T,
    value: string | number,
    delay : number =600
  ): (...args : Parameters<T>)=> void {
    let timer: ReturnType<typeof setTimeout>
    
    return (...args : Parameters<T>)=>{
        clearTimeout(timer)
        timer = setTimeout(()=>{
          fn(...args);
          
        },delay)
    }

  }