# Pracial grphql
Se implementa capa de grphql para hacer consultas en api colombia


para ejecuttar proyecto (package.json)
npm install
npm star
# endpoint
http://localhost:4000/

# consultas
query {
  departments {
    id
    name
    population
    municipalities
  }
}
query {
  cities {
    id
    name
    population
    departmentId
  }
}
fragment DepartmentInfo on Department {
  id
  name
  population
  municipalities
}

query {
  departments {
    ...DepartmentInfo
  }
}