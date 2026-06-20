import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({name:'title', title:'Title', type:'string'}),
    defineField({name:'slug', title:'Slug', type:'slug', options:{source:'title'}}),
    defineField({name:'category', title:'Category', type:'string',
      options:{list:['Education','Technology','Ideas','Learning','EdTech','Leadership']}}),
    defineField({name:'publishedAt', title:'Published At', type:'datetime'}),
    defineField({name:'readTime', title:'Read Time (min)', type:'number'}),
    defineField({name:'excerpt', title:'Excerpt', type:'text', rows:3}),
    defineField({name:'featured', title:'Featured', type:'boolean'}),
    defineField({name:'coverImage', title:'Cover Image', type:'image',
      options:{hotspot:true}}),
    defineField({name:'body', title:'Body', type:'array',
      of:[{type:'block'},{type:'image',options:{hotspot:true}}]}),
  ]
})