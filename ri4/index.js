// modulo
class Cliente{
    #cpf
    constructor(nome,cpf,endereco){
        this.nome = nome
        this.endereco = endereco
        this.#cpf = cpf
        this.telefones = new Set()
    }
 
    get pegaCpf(){
        return this.#cpf
    }
 
    #colocarMaiusculo(texto){
        return texto.toUpperCase()
    }
 
    #colocarMinusculo(texto){
        return texto.toLowerCase()
    }
}
 
class Telefone{
    constructor(ddd,numero){
        this.ddd = ddd
        this.numero = numero
    }
}
 
class Endereco{
    constructor(estado,cidade,rua,numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
 
    #colocarMaiusculo(texto){
        return texto.toUpperCase()
    }
 
    #colocarMinusculo(texto){
        return texto.toLowerCase()
    }
}
 
class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }
 
    get pegarCnpj(){
        return this.#cnpj
    }
 
    #colocarMaiusculo(texto){
        return texto.toUpperCase()
    }
 
    #colocarMinusculo(texto){
        return texto.toLowerCase()
    }

    detalhes(){
        let d = '\nRazão Social: ' + this.razaoSocial + '\nNome Fantasia: ' + this.nomeFantasia + '\n------------'
        
        for (let cli of this.clientes){
           d = d + '\nNome: ' + cli.nome + '\nEstado: ' + cli.endereco.estado + ' Cidade: ' + cli.endereco.cidade
            + ' Rua: ' + cli.endereco.rua + ' Número: ' + cli.endereco.numero + '\n'
            for (let tel of cli.telefones){
                d = d + 'DDD: ' + tel.ddd + ' Número: ' + tel.numero + '\n'
            }   
        }

        return d
    }
}

export{Cliente,Telefone,Endereco,Empresa}