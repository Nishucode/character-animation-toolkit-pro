export interface Animation {
  _id: string;
  name: string;
  category: 'expression' | 'movement' | 'action';
  characterType: 'human' | 'animal' | 'bird' | 'vehicle' | 'abstract';
  filePath: string;
  tags: string[];
}