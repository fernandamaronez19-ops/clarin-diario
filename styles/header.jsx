function Header() {
    const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 

    })
    return(
        <header>
            <div>
                <span>Ediçao de Nova York</span>
                <span>{hoje}</span>
                <span>U$1,50</span>
                </div>

<h1 className="cabeçalho _ titulo ">.O  Clarin Diario ?</h1>   
<p 
className="cabeçalho _ lema">A verdade doa a aquem doer -inclusive a certos aracnidios  </p> 
<nav className="cabeçalho_menu">
    <a href="">Cidade</a>
    <a href="">Ameaças urbanas </a>
    <a href="">opinião do Editor </a>
    <a href="">Esportes</a>
    <a href="">classificados</a>
    
</nav> 

  </header> 
       
            
            
       
    