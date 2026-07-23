

let companies = [
    {
        id:"201",
        name:"Google",
        numberOfEmployees:100000,
    },
    {
        id:"202",
        name:"Microsoft",
        numberOfEmployees:150000,
    },
    {
        id:"203",
        name:"Amazon",
        numberOfEmployees:120000,
    }
];

export function getCompanies(req,res){
    res.status(200).json(companies);
};
export function getCompanyById(req,res){
    const id = req.params.id;
    const company = companies.find(
        (company)=>company.id === id
    );
    if(!company){
        return res.status(404).json({
            success:false,
            message:"Company not found"
        });
    }
    res.status(200).json({
        success:true,
        company
    });
};
//adding a company
export function addCompany(req,res){
    const company = req.body;
    const existingCompany = companies.find(
        (c)=>c.id === company.id
    );
    if(existingCompany){
        return res.status(400).json({
            success:false,
            message:"Company ID already exists"
        });
    }
    companies.push(company);
    res.status(201).json({
        success:true,
        message:"Company registered successfully",
        company
    });
}
//updating a company
export function updateCompany(req,res){
    const id = Number(req.params.id);
    const updatedCompany = req.body;
    let companyFound = false;
    companies = companies.map((company)=>{
        if(company.id === id){
            companyFound = true;
            return {...company,...updatedCompany};
        }
        return company;
    });
    if(!companyFound){
        return res.status(404).json({
            success:false,
            message:"Company not found"
        });
    }
    res.status(200).json({
        success:true,
        message:"Company updated successfully",
        company: updatedCompany
    });
}
//delete company 
export function deleteCompany(req,res){
    const id = Number(req.params.id);
    const company = companies.find((company)=>company.id === id);
    
    companies = companies.filter(
        (company)=>company.id !== id
    );
    if(!company){
        return res.status(404).json({
            success:false,
            message:"Company not found"
        });
    }
    res.status(200).json({
        success:true,
        message:"Company deleted successfully"
    });
}; 




