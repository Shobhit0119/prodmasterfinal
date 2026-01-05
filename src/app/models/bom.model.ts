export interface Bom{
    bomId:string;
    productId:string;
    rawMaterialIds:string[];
    bomVersion:number;
    state:'Active'|'Obsolete';
}