// teste do modulo
import {Cliente,Telefone,Endereco,Empresa} from '../ri4/index.js'

// criando os clientes
let end_cli1 = new Endereco('SP', 'São José dos Campo','Avenida Rui Barbosa','70')
let tel1_cli1 = new Telefone('12','555555555')
let tel2_cli1 = new Telefone('12','777755331')
let cli1 = new Cliente('Maria', '34205698701', end_cli1)
cli1.telefones.add(tel1_cli1)
cli1.telefones.add(tel2_cli1)

let end_cli2 = new Endereco('MG', 'Ouro Preto', 'Rua Conde de Bobadela', '120')
let tel1_cli2 = new Telefone('12','888554410')
let tel2_cli2 = new Telefone('11','159468237')
let cli2 = new Cliente('Carlos', '45698712300', end_cli2)
cli2.telefones.add(tel1_cli2)
cli2.telefones.add(tel2_cli2)

let end_cli3 = new Endereco('MG', 'Ouro Preto','Rua Argemiro Sanna','530')
let tel1_cli3 = new Telefone('12','111111122')
let tel2_cli3 = new Telefone('12','223322332')
let cli3 = new Cliente('Aline', '34205698701', end_cli3)
cli3.telefones.add(tel1_cli3)
cli3.telefones.add(tel2_cli3)

let end_cli4 = new Endereco('SP', 'São Paulo','Rua Augusta','10')
let tel1_cli4 = new Telefone('11','333557799')
let tel2_cli4 = new Telefone('12','159456442')
let cli4 = new Cliente('Marcos', '11111111223', end_cli4)
cli4.telefones.add(tel1_cli4)
cli4.telefones.add(tel2_cli4)

let end_cli5 = new Endereco('SP', 'São José dos Campo','Rua Vilaça','750')
let tel1_cli5 = new Telefone('12','999666333')
let tel2_cli5 = new Telefone('12','222444888')
let cli5 = new Cliente('Pedro', '12345678900', end_cli5)
cli5.telefones.add(tel1_cli5)
cli5.telefones.add(tel2_cli5)

// criando o endereço da empres
let end_empresa = new Endereco('MG', 'Ouro Preto', 'Rua Conde de Bobadela', '30')

// criando os telefones da empresa
let tel1_emp = new Telefone('11','121212121')
let tel2_emp = new Telefone('11','232323232')

// criando a empres
let empresa = new Empresa('Bolo LTDA','Bolos da Ana','12312312312311',end_empresa)

// adicionando os telefones da empresa
empresa.telefones.add(tel1_emp)
empresa.telefones.add(tel2_emp)

// adicionando os clientes da empresa
empresa.clientes.add(cli1)
empresa.clientes.add(cli2)
empresa.clientes.add(cli3)
empresa.clientes.add(cli4)
empresa.clientes.add(cli5)

// para ver só os cliente e a empresa, sem usa o detalhe()
// console.log(cli1)
// console.log(cli2)
// console.log(cli3)
// console.log(cli4)
// console.log(cli5)
// console.log(empresa)

console.log(empresa.detalhes())